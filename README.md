# repo-activity-report

Generates a repository activity report summarizing recent Pull Requests and Issues.

## Usage

```yaml
- uses: ollieb89/repo-activity-report@v1.0.0
  with:
    token: ${{ secrets.GITHUB_TOKEN }}
    days: 7
```

## License

MIT
