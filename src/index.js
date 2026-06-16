const core = require('@actions/core');
const github = require('@actions/github');

async function run() {
  try {
    const token = core.getInput('token');
    const days = parseInt(core.getInput('days'));
    const octokit = github.getOctokit(token);
    const { owner, repo } = github.context.repo;

    const since = new Date();
    since.setDate(since.getDate() - days);
    const sinceIso = since.toISOString();

    console.log(`Fetching activity for ${owner}/${repo} since ${sinceIso}`);

    // Fetch Issues & PRs
    const { data: issues } = await octokit.rest.issues.listForRepo({
      owner,
      repo,
      since: sinceIso,
      state: 'all'
    });

    const pulls = issues.filter(i => i.pull_request);
    const actualIssues = issues.filter(i => !i.pull_request);

    let report = `# Activity Report for ${owner}/${repo}\n\n`;
    report += `**Period:** Last ${days} days (since ${sinceIso})\n\n`;

    report += `## Summary\n`;
    report += `- New/Updated Pull Requests: ${pulls.length}\n`;
    report += `- New/Updated Issues: ${actualIssues.length}\n\n`;

    if (pulls.length > 0) {
      report += `## Pull Requests\n`;
      pulls.forEach(p => {
        report += `- [${p.title}](${p.html_url}) (#${p.number}) - ${p.state}\n`;
      });
      report += '\n';
    }

    if (actualIssues.length > 0) {
      report += `## Issues\n`;
      actualIssues.forEach(i => {
        report += `- [${i.title}](${i.html_url}) (#${i.number}) - ${i.state}\n`;
      });
      report += '\n';
    }

    core.setOutput('report', report);
    console.log('Report generated successfully.');
    
  } catch (error) {
    core.setFailed(error.message);
  }
}

run();
