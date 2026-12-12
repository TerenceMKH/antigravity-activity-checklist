# Get the course from GitHub

[Back to Start here](../README.md#start-here)

## Do you need an account?

| What you want to do | Start here |
| --- | --- |
| Read and run a public course | Open the repo and choose **Code → Download ZIP**, or clone its HTTPS URL with Git. You can do either while signed out. |
| Open a private course | Sign in to GitHub using an account that has been given access, then download or clone. |
| Fork a public course to your own GitHub account | Sign in first. A fork gives you a separate repo for your own work. |

Use ZIP for the shortest setup. Use Git clone if you want the original commit history for practice. [Download an archive](https://docs.github.com/en/repositories/working-with-files/using-files/downloading-source-code-archives) · [Clone a repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository) · [Fork a repository](https://docs.github.com/en/pull-requests/how-tos/work-with-forks/fork-a-repo)

## Create a free GitHub account

Skip to [Get the files](#get-the-files) if you already have a GitHub account or you can open the course while signed out and only want a copy.

1. Open [GitHub Sign up](https://github.com/signup). For email sign-up, enter an email address you can access, choose a password and pick a username. Your username is the public name GitHub shows for your account.
2. Follow GitHub's verification prompts. Check your inbox for the verification message and complete the step it gives you. If the message does not arrive, check spam or resend it from GitHub under **Settings → Emails**.
3. Sign in and open the [course repository](https://github.com/TerenceMKH/antigravity-activity-checklist). If the repo is private and shows a 404, confirm you are signed in to the correct account. If access has yet to be granted, send the course organizer your GitHub username. Keep your verification codes and password to yourself.

You are ready when you can see the course README on GitHub. [GitHub account setup](https://docs.github.com/en/account-and-profile/how-tos/account-management/creating-an-account-on-github) · [Verify your email address](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/verifying-your-email-address)

## Get the files

### Download ZIP

1. On the [course repository](https://github.com/TerenceMKH/antigravity-activity-checklist), select **Code → Download ZIP**.
2. Extract the ZIP. Open a terminal inside the extracted folder containing `README.md` and `package.json`. The folder name may end in `-main`.
3. Return to [Start here](../README.md#start-here) to install Node.js and run the first checkpoint. If you want to do the final Git exercise from this ZIP, the [final exercise](checkpoints.md#finish-with-antigravity) shows how to start a local history.

### Clone with Git

Install [Git](https://git-scm.com/downloads) and open a terminal in the folder where you want to save the course. Run the command for the current visibility. The clone creates a new folder named `antigravity-activity-checklist`.

For a **public** repo:

```sh
git clone https://github.com/TerenceMKH/antigravity-activity-checklist.git
cd antigravity-activity-checklist
```

For a **private** repo you can already open on GitHub, install the [GitHub CLI](https://cli.github.com/) and run these commands. Skip the sign-in command if the CLI already uses the correct GitHub account.

```sh
gh auth login --hostname github.com --web --git-protocol https
gh repo clone TerenceMKH/antigravity-activity-checklist
cd antigravity-activity-checklist
```

You can also use [GitHub Desktop](https://desktop.github.com/) from **Code → Open with GitHub Desktop**.

[Continue to Start here](../README.md#start-here)
