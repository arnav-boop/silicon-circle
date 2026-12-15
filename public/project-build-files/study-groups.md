# Study group bot build notes

## What you'll need

- Python 3
- A Discord application and bot account
- The `discord.py` package
- SQLite (included with most Python installations)

## Start here

1. Create a bot in the Discord developer portal and invite it to a test server.
2. Keep the bot token in an environment variable. Never commit it or share it in a project post.
3. Add a `!study create` command that creates a group with a subject, time, and member limit.
4. Save group data to SQLite and add commands to join, leave, and list groups.
5. Add reminders only after members opt in, and make it easy to leave a group.

Use a private test server while developing. Ask a trusted adult before inviting a bot to a large public server.
