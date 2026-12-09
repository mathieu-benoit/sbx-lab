# 🎉 Wrap up

You've completed the **Docker Sandboxes with GitHub Copilot Lab**. Well done!

✅ You now know how to:

- Control which network destinations your agents can reach with **network policies**.
- Read an agent's **kit** to see what it runs and what it's given, and write your own mixin.
- Keep your **credentials** out of the agent's reach while still letting it authenticate.
- Run an agent in **direct mode**, or in isolated **clone mode** with several agents **in parallel**, and review their work before merging it.
- Monitor your sandboxes and their network activity from the **TUI dashboard** and with `sbx policy log`.
- Run **Docker inside a sandbox** and reach the services with **port forwarding**.
- Give your agent tools through the **MCP gateway** without opening its network.
- Run the same agent in a **cloud sandbox**, and share its app with a public URL.

## Clean up

```mermaid
graph LR
    You(["You"])

    subgraph Lab["What the lab left on your machine"]
        direction TB
        Sandboxes["Sandboxes<br/>quickstart, fix-bugs, add-search, add-notif, dhi, shell-demo"]
        McpRegistration["DHI MCP registration"]
        Secrets["github and copilot secrets"]
        Policy["Locked Down policy"]
    end

    You -->|sbx rm| Sandboxes
    You -->|sbx mcp rm dhi| McpRegistration
    You -->|sbx secret rm| Secrets
    You -->|"keep it, or sbx policy reset"| Policy

    %% Styles — containers
    style Lab fill:#E5F2FC,stroke:#1D63ED,color:#00084D

    %% Styles — leftover nodes
    style Sandboxes fill:#e0f2e6,stroke:#6db88a,color:#384D54
    style McpRegistration fill:#fff,stroke:#0DB7ED,color:#384D54
    style Secrets fill:#fff,stroke:#0DB7ED,color:#384D54
    style Policy fill:#fff,stroke:#0DB7ED,color:#384D54

    %% Styles — actor
    style You fill:#fff,stroke:#1D63ED,color:#00084D
```

If you did the [Cloud sandboxes](11-cloud-sandboxes.md) module, you removed its sandbox at the end of it: `sbx --cloud ls` should show `No sandboxes found`. The steps below are for your machine.

Remove the sandboxes created during the lab, along with everything inside them (images, containers, and data). `sbx rm` doesn't remove a running sandbox, and `quickstart` is probably still running, so stop them all first (stopping one that is already stopped is fine):

```bash id=host terminal-id=terminal-2
sbx ls
sbx stop quickstart fix-bugs add-search add-notif dhi
```

```bash id=host terminal-id=terminal-2
sbx rm quickstart fix-bugs add-search add-notif dhi
```

```bash id=host terminal-id=terminal-2
sbx rm shell-demo
```

`sbx rm` asks for confirmation. `--force` skips it and also removes running sandboxes. `shell-demo` is the sandbox from the network policies module. `sbx prune` removes all stopped sandboxes at once, including ones that aren't from this lab, so use it with care.

> [!NOTE]
> For the three clone-mode sandboxes (`fix-bugs`, `add-search`, `add-notif`), `sbx rm` warns that commits made inside them are lost unless you fetched them first. You did, and you merged them, so you lose nothing. Fetched branches are also kept in your repository under `refs/sandboxes/<name>/*` after removal, and `git branch <local-name> refs/sandboxes/<name>/main` recovers one.

> [!TIP]
> Removing the sandboxes keeps the sandbox images, so your next sandboxes start in seconds. To see how much disk `sbx` uses, run `sbx df`. To free space, preview what would go with `sbx template prune --dry-run` (by default, unused untagged images; images in use are protected), then run it without `--dry-run`.

> [!TIP]
> Since `sbx` v0.56, the persistent volumes of a kit belong to the sandbox's **name** and survive `sbx rm`. The lab's kits declare none, so `sbx volume ls` should say `No retained local volumes found`. If it lists volumes from your other work, remove the ones you don't need with `sbx volume rm`.

If you don't want to keep the DHI MCP server, remove its registration:

```bash id=host terminal-id=terminal-2
sbx mcp rm dhi
```

Remove the GitHub token you stored in [Secrets and credentials](03-secrets-credentials.md) from your OS keychain (skip this if you use these two secrets for other work):

```bash id=host terminal-id=terminal-2
sbx secret rm github -f
```

```bash id=host terminal-id=terminal-2
sbx secret rm copilot -f
```

Your network policy is still **Locked Down**, with no rule of your own: the lab's hosts came from the kits, for their sandboxes only (check with `sbx policy ls`). Keep it, adding hosts as your projects need them, or go back to the **Balanced** profile:

```bash id=host terminal-id=terminal-2
sbx policy reset
```

Then choose **Balanced** in the picker. To do the same without the picker, run `sbx policy reset --force`, then `sbx policy init balanced`.

## Next steps

- [Get Started with Docker Sandboxes learning path](https://docs.docker.com/learn/paths/get-started-with-docker-sandboxes/)
- [Build and customize Docker Sandbox environments learning path](https://docs.docker.com/learn/paths/build-and-customize-docker-sandbox-environments/)
- [Docker Sandboxes documentation](https://docs.docker.com/ai/sandboxes/)
- [Sandboxes versus containers](https://www.docker.com/products/docker-sandboxes/vs-containers/)
- [Docker Sandbox Kit specification](https://github.com/docker/sandbox-kit-spec)

## Feedback

Did you find a problem or have an idea to improve this lab? [Open an issue](https://github.com/mathieu-benoit/sbx-lab/issues). Thank you for joining!

[[<< Previous: Cloud sandboxes](11-cloud-sandboxes.md) | [Home](../README.md)]
