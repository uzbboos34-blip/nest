import { Injectable } from "@nestjs/common";
import { Posts } from "./interfaces/posts.interface";

@Injectable()

export class PostsService {

    private posts: Posts[] = []

    getAllPosts(){
        return this.posts
    }

    create(createPostDto){
        this.posts.push(createPostDto)
        return {
            message: 'Post created successfully'
        }
    }

    update(id: number, updatePostDto){
        const post = this.posts.find(p => p.id == id)
        if (!post) {
            return {
                message: 'Post not found'}
        }
        updatePostDto.title ? post.title = updatePostDto.title : post.title
        updatePostDto.content ? post.content = updatePostDto.content : post.content
        return {
            message: 'Post updated successfully'
        }
    }

    delete(id: number){
        this.posts = this.posts.filter(p => p.id != id)
        return{
            message: 'Post deleted successfully'
        }
    }
}
