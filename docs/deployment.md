# Deploy the CAMM website to Opalstack

Editors save changes to `main` on GitHub (`origin`). A maintainer chooses when to publish those changes by pushing `main` to a second Git remote called `production`. The Opalstack server builds the pushed source with Hugo and copies the generated pages and assets into the static app. GitHub Pages publishes the editor handbook from `docs/` separately.

## 1. Prepare the static application on Opalstack

In the Opalstack dashboard, check that the site for **static.utcamm.org** routes `/` to the **utcamm_www_static** static application owned by **camm**. Set up DNS and HTTPS for this hostname if it is new. The serving directory is `/home/camm/apps/utcamm_www_static`. [Opalstack site routes](https://docs.opalstack.com/user-guide/sites/)

From your Mac, log in with `ssh camm@opal4.opalstack.com`. Run the following **on the server**. Check that the Hugo version is **0.170.0 or later**, the other commands are available (Python 3.6 or later), and the app directory exists and is writable.

```sh
hugo version
python3 --version
command -v git tar rsync
ls -lad /home/camm/apps/utcamm_www_static
test -w /home/camm/apps/utcamm_www_static && echo "App directory is writable"
```

## 2. Create and configure the receiving repository on the server

This bare repository holds Git history, the hook, and its record of the last successful deployment. The hook builds in a temporary directory inside the bare repository. Run these commands as `camm` in the same SSH session.

```sh
repo=/home/camm/repos/utcamm_www_static
mkdir -p /home/camm/repos
git init --bare "$repo"
git --git-dir="$repo" symbolic-ref HEAD refs/heads/main
git --git-dir="$repo" config camm.hugo "$(command -v hugo)"
git --git-dir="$repo" config camm.webroot /home/camm/apps/utcamm_www_static
git --git-dir="$repo" config camm.baseurl https://static.utcamm.org/
exit
```

Recording Hugo’s full path lets the hook find it when Git connects over SSH. The public URL is a setting in this server’s Git repository, so you can change it later.

## 3. Install the hook and check the remote from your Mac

In Terminal, change into the local repository containing `hugo.toml`. Copy the versioned hook to the server and activate it. The second command replaces the server’s `post-receive` hook. If that repository already uses a custom hook, review it before replacing it.

```sh
scp deploy/post-receive camm@opal4.opalstack.com:/home/camm/repos/utcamm_www_static/hooks/post-receive.new &&
ssh camm@opal4.opalstack.com 'cd /home/camm/repos/utcamm_www_static/hooks && chmod 755 post-receive.new && mv post-receive.new post-receive'
```

Use `git remote -v` to check your remotes. The project’s working copy already has `production`. On a **fresh clone**, add it once:

```sh
git remote add production camm@opal4.opalstack.com:/home/camm/repos/utcamm_www_static
```

Git remotes belong to each local clone. Keep `origin` pointing at GitHub and `main` tracking `origin/main`. Reinstall the hook with the two copy commands above whenever you change `deploy/post-receive`.

## 4. Publish a revision

Start on your local `main` branch with your changes committed. Pull in any edits saved through Pages CMS. Push to GitHub first so editors and the server share the same revision.

```sh
git switch main &&
git pull --ff-only origin main &&
git push origin main &&
git push production main
```

If you have already synced with GitHub, the release command is simply **`git push production main`**. A branch or tag push that does not update `main` leaves the live site alone.

The hook builds into an empty directory and checks that Hugo produced `index.html` before transferring files. On the first release it overwrites any files at matching paths in the app, so back up the current site first if you need to keep it. Later releases also remove files previously managed by the hook that Hugo no longer generates. Files at other paths, such as host verification files, stay in place.

Look for **`remote: Published CAMM <commit> to /home/camm/apps/utcamm_www_static`** in the push output. Open the [deployed website](https://static.utcamm.org/) and check a page you changed. The hook serializes deployments. A transfer updates the existing application directory file by file.

## Retry a deployment or change the hostname

Git accepts the commit before running `post-receive`. If you see a build or transfer error, fix it and run the following from your Mac. This rebuilds the current server `main`, including when Git says “Everything up-to-date.” A failed Hugo build leaves the previous site in place. A failed file transfer can be retried with the same command. [Git post-receive behavior](https://git-scm.com/docs/githooks#post-receive)

```sh
ssh camm@opal4.opalstack.com '/home/camm/repos/utcamm_www_static/hooks/post-receive --redeploy'
```

When the public hostname changes, update the Opalstack route, DNS and HTTPS certificate for that domain. Then log in to the server, replace the example URL below with the real address including the trailing slash, and rebuild:

```sh
repo=/home/camm/repos/utcamm_www_static
git --git-dir="$repo" config camm.baseurl https://example.org/ &&
"$repo/hooks/post-receive" --redeploy
```

[Handbook home](./)
