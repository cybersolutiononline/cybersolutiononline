<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep news publishing in authenticated server functions with database-enforced admin roles; public news and RSS expose only published posts, so clients cannot read drafts or publish.
- Import external RSS only from the server-side curated source list with redirects disabled, bounded payloads and plain-text parsing, to prevent private-network access and executable content.
- Keep one root authentication listener and shared author identity context so navigation reflects sign-in without duplicate subscriptions.
