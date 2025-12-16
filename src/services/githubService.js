import axios from "axios";

export async function fetchIssues(repo) {
  const url = `https://api.github.com/repos/${repo}/issues`;
  const res = await axios.get(url, {
    params: { state: "open", per_page: 100 }
  });

  return res.data.filter(issue => !issue.pull_request);
}
