const Imagekit = require("@imagekit/nodejs");


const imagekit = new Imagekit({

     
    privateKey: 'private_LqkjUyNgzkEIQeVjrp/T+REK/rI='
       // kabhi hm password ko openly nhi rakte
})

async function uploadFile(file){
    const result = await imagekit.files.upload({
        file: file.buffer.toString("base64"),
        fileName: file.originalname
    })
    return result;
}

// async function uploadFile(buffer){
//     const result = await imagekit.files.upload({    
//         file: buffer.toString("base64"),
//         filename: "ai-generated-ai-generative-beautiful-rhododendron-flowers-over-sunset-mountains-field-landscape-graphic-art-photo.webp"
//     })
//     return result;
// }

module.exports = uploadFile;