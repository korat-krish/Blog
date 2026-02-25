const Blog = require ('../model/blogmodel');

const addblog = (req,res) => {
    try {

        const {title,image,content,category,author} = req.body;
        if(!title || !image || !content || !category){
            return res.status(400).send("All fields are required");
        }

        const blog = new Blog({
            title ,
            image ,
            content ,
            category 
        });
        blog.save();
        res.redirect('/dashboard');
    } catch (err) {
        console.log("Error adding blog:", err);
        res.status(500).send("Server error");
    }
}

const singleblog = async (req,res)=>{
        try {
            const blogId = req.params.id;
            const blog = await Blog.findById(blogId);

            if (!blog) {
                return res.status(404).send("Blog not found");
            }

            res.render('pages/singleblog', { blog });
        }catch (err) {
            console.log("Error fetching blog:", err);
            res.status(500).send("Server error");
        }
}
module.exports =
{
    addblog,
    singleblog  
}