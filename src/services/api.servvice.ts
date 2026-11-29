import { Post } from "../types/post.types";

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export async function getAllPost(): Promise<void> {
    try {
        const response = await fetch (`${BASE_URL}/posts`)
        const data : Post[] =  await response.json()


        console.log(`[GET ALL ] status HTTP : ${response.status} ${response.statusText}`);
        console.log("Berhasil mengambil semua data :", data.slice(0,3));
    } catch (error) {
        console.log('gagal mengambil data', error);
        
    }
}

export async function getIdPost(id : number): Promise<void> {
    try {
        const response = await fetch(`${BASE_URL}/posts/${id}`)
        
        if(!response.ok) {
            console.log(`[GET ID ${id}] status HTTP : ${response.status} ${response.statusText}`);
            return
        }
        const data : Post = await response.json()
        console.log(`[GET ID ${id}] status HTTP : ${response.status} ${response.statusText}`);
        console.log('Berhasil mengambil data :', data);
        
    }catch(error){
        console.error('terjadi kesalahan jaringan', error);
        
    }
    
}

export async function createPost(PostBaru : Post): Promise<void> {
    try{
        const response = await fetch (`${BASE_URL}/posts`, {
            method : 'POST',
            headers : {
                'content-type' : 'application/json'
            }, 
            body : JSON.stringify(PostBaru)                   
        });
        const hasil : Post = await response.json()

        console.log(`[POST] status HTTP : ${response.status} ${response.statusText}`);
        console.log('Berhasil menambahkan data baru', hasil);
    } catch(error) {
        console.log('terjadi kesalah gagal membuat api baru', error);
        
    }
    
}

export async function UpdatePost(id : number, UpdatePost : Post): Promise<void> {
    try {
        const response = await fetch (`${BASE_URL}/posts/${id}`, {
            method : "PUT",
            headers : {
                'content-type' : 'application/json',
            }, 
            body : JSON.stringify(UpdatePost)
        });

        if (!response.ok) {
            console.log(`[PUT ${id}] status HTTP : ${response.status} ${response.statusText}`);
            return
        }
        const hasil : Post = await response.json()

        console.log(`[PUT ${id}] status HTTP : ${response.status} ${response.statusText}`);
        console.log('berhasil melakukan update data', hasil);
        
    }catch(error) {
        console.log('terjadi kesalahan gagal melakukan update data', error);
        
    }
    
}

export async function deletePost(id : number): Promise<void> {
    try {
        const response = await fetch (`${BASE_URL}/posts/${id}`, {
            method : 'DELETE'
        });

        console.log(`[DELETE ${id}] status HTTP: ${response.status} ${response.statusText}`);
        console.log('Berhasil menghapus data dari database');
    } catch(error) {
        console.error('gagal menghapus data dari server',  error);
        
    }
    
}