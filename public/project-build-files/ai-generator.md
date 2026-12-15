# AI image generator build notes

## What you'll need

- Python and FastAPI for a small API
- React for the interface
- A model you can use locally or through a provider whose terms you have checked

## Start here

1. Decide what content the tool should and should not generate.
2. Build an API endpoint that validates prompts and keeps API keys on the server.
3. Add clear loading, failure, and retry states to the React interface.
4. Set sensible limits so one person cannot exhaust a shared model quota.
5. Explain what data is sent to the model provider and avoid collecting personal information.

Check model and provider terms before publishing or sharing generated images.
