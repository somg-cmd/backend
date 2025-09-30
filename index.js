require('dotenv').config()

const express = require('express')


const app = express()


const port = 4000

const githubData={
  "login": "Som-cmd",
  "id": 133216675,
  "node_id": "U_kgDOB_C5ow",
  "avatar_url": "https://avatars.githubusercontent.com/u/133216675?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/Som-cmd",
  "html_url": "https://github.com/Som-cmd",
  "followers_url": "https://api.github.com/users/Som-cmd/followers",
  "following_url": "https://api.github.com/users/Som-cmd/following{/other_user}",
  "gists_url": "https://api.github.com/users/Som-cmd/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/Som-cmd/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/Som-cmd/subscriptions",
  "organizations_url": "https://api.github.com/users/Som-cmd/orgs",
  "repos_url": "https://api.github.com/users/Som-cmd/repos",
  "events_url": "https://api.github.com/users/Som-cmd/events{/privacy}",
  "received_events_url": "https://api.github.com/users/Som-cmd/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 0,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2023-05-11T10:22:00Z",
  "updated_at": "2023-05-11T10:22:00Z"
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req,res)=>{
    res.send('somdot.com!')
})

app.get('/github', (req,res)=>{
    res.json(githubData)
})


app.get('/login', (req,res)=>{
    res.send('<h1>please login at chai aur code </h1>')
})

app.get('/chai',(req,res)=>{
    res.send('hii this is chai ')
    
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
 