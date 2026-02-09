import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { CreatePostDto } from "./dto/posts.create.dto";
import { PostsService } from "./posts.service";
import { Posts } from "./interfaces/posts.interface";


@Controller('posts')
export class PostsController {
    constructor(private readonly postsService: PostsService) {}

    @Get()
    getAllPosts(): Posts[] {
        return this.postsService.getAllPosts();
    }

    @Post()
    create(@Body() createPostDto: CreatePostDto){
        return this.postsService.create(createPostDto)
    }

    @Put(":id")
    update(
        @Param("id", ParseIntPipe) id: number,
        @Body() updatePostDto: CreatePostDto
    ){
        return this.postsService.update(id, updatePostDto)
    }

    @Delete(":id")
    delete(
        @Param("id", ParseIntPipe) id: number
    ){
        return this.postsService.delete(id)
    }
}