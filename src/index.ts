import { ListFormat } from "typescript";
import { 
    getAllPost,
    getIdPost,
    createPost,
    UpdatePost,
    deletePost

 } from "./services/api.servvice";

 async function main() {
    console.log("DEMO RESTFUL API MENGGUNAKAN API SEBAGAI CLIENT ");

    // await getAllPost()    
    
    // console.log('n/..................................n/');
    
    // await getIdPost(1)

    // console.log('n/..................................n/');

    await createPost({
        title : 'pertemuan 4',
        body : 'belajar RestFull Api as a client'
    })

    // console.log('n/..................................n/');

    // await UpdatePost(1, {
    //     title : 'pertemuan 5',
    //     body : 'sudah selesai belajar RestFull Api'
    // });

    // console.log('n/..................................n/');
    
   //  await deletePost(1)
    
 }

 main()