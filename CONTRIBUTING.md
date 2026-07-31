# Contributing & Branch Workflow

`main` is the shared, protected branch. **Never push directly to `main`.**
All work happens on a branch and merges in through a pull request (PR).

## 1. Start from an up-to-date `main`

```bash
git checkout main
git pull origin main
```

## 2. Create a feature branch

Use a short, descriptive name, optionally prefixed with your initials or a type:

```bash
git checkout -b feature/short-description
# examples:
#   git checkout -b feature/login-page
#   git checkout -b fix/broken-nav
#   git checkout -b dt/experiment
```

Branch prefixes we use:

| Prefix     | Use for                      |
|------------|------------------------------|
| `feature/` | new functionality            |
| `fix/`     | bug fixes                    |
| `chore/`   | tooling, config, cleanup     |

## 3. Commit your work

```bash
git add .
git commit -m "Clear message describing the change"
```

## 4. Push your branch to GitHub

The first push sets the upstream so later pushes are just `git push`:

```bash
git push -u origin feature/short-description
```

## 5. Open a pull request into `main`

- Go to https://github.com/Givelify/hackathon-404 and click **Compare & pull request**,
  or open: https://github.com/Givelify/hackathon-404/pulls
- Set the base branch to `main` and the compare branch to yours.
- Add a description and request a review from a teammate.

## 6. Keep your branch fresh (if `main` moved while you worked)

```bash
git checkout main
git pull origin main
git checkout feature/short-description
git merge main          # resolve any conflicts, then commit
git push
```

## 7. After the PR is merged

```bash
git checkout main
git pull origin main
git branch -d feature/short-description   # delete the local branch
```

## Quick reference

```bash
git checkout main && git pull origin main      # sync main
git checkout -b feature/xyz                     # new branch
git push -u origin feature/xyz                  # publish branch
git checkout main && git pull                    # after merge, resync
```
