import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type UserId = Principal;
export type CommentId = bigint;
export type Time = bigint;
export interface Notification {
    id: bigint;
    userId: UserId;
    read: boolean;
    message: string;
    timestamp: Time;
}
export type PostId = bigint;
export interface Message {
    content: string;
    sender: UserId;
    timestamp: Time;
}
export interface Post {
    id: PostId;
    content: string;
    author: UserId;
    timestamp: Time;
}
export interface backendInterface {
    addComment(postId: PostId, content: string): Promise<CommentId>;
    addMessage(content: string): Promise<void>;
    createPost(content: string): Promise<PostId>;
    followUser(userIdToFollow: UserId): Promise<void>;
    getAllPosts(): Promise<Array<Post>>;
    getChatHistory(): Promise<Array<Message>>;
    getNotifications(): Promise<Array<Notification>>;
    getPost(id: PostId): Promise<Post>;
    likePost(postId: PostId): Promise<void>;
}
