const express = require('express')
const app = express()
const port = 3000

app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    let siteName = "My Express Site"
    let search = "Search here..."
    res.render("index", { siteName: siteName, search: search})
})

app.get('/blog/:slug', (req, res) =>  {
    let blogTitle = "About Us"
    let blogcontent = "This is the about page content."
    res.render("blogpost",{blogTitle, blogcontent})
}) 

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
