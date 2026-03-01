import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Set "mo:core/Set";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

actor {
  // ------------------------
  // Types and Modules
  // ------------------------

  type UserId = Principal;
  type PostId = Nat;
  type CommentId = Nat;

  type Post = {
    id : PostId;
    author : UserId;
    content : Text;
    timestamp : Time.Time;
  };

  type Comment = {
    id : CommentId;
    postId : PostId;
    author : UserId;
    content : Text;
    timestamp : Time.Time;
  };

  type Notification = {
    id : Nat;
    userId : UserId;
    message : Text;
    timestamp : Time.Time;
    read : Bool;
  };

  type Message = {
    sender : UserId;
    content : Text;
    timestamp : Time.Time;
  };

  module Post {
    public func compare(p1 : Post, p2 : Post) : Order.Order {
      Nat.compare(p1.id, p2.id);
    };
  };

  module Comment {
    public func compare(c1 : Comment, c2 : Comment) : Order.Order {
      Nat.compare(c1.id, c2.id);
    };
  };

  module Notification {
    public func compare(n1 : Notification, n2 : Notification) : Order.Order {
      Nat.compare(n1.id, n2.id);
    };
  };

  // ------------------------
  // Data Structures
  // ------------------------

  var nextPostId = 0;
  var nextCommentId = 0;
  var nextNotificationId = 0;

  let posts = Map.empty<PostId, Post>();
  let comments = Map.empty<CommentId, Comment>();
  let likes = Map.empty<PostId, Set.Set<UserId>>();
  let followers = Map.empty<UserId, Set.Set<UserId>>();
  let notifications = Map.empty<UserId, [Notification]>();
  let chatHistory = Map.empty<UserId, [Message]>();

  // ------------------------
  // Core Functions
  // ------------------------

  public shared ({ caller }) func createPost(content : Text) : async PostId {
    let postId = nextPostId;
    nextPostId += 1;

    let post : Post = {
      id = postId;
      author = caller;
      content;
      timestamp = Time.now();
    };

    posts.add(postId, post);
    postId;
  };

  public query ({ caller }) func getPost(id : PostId) : async Post {
    switch (posts.get(id)) {
      case (null) { Runtime.trap("Post not found") };
      case (?post) { post };
    };
  };

  public query ({ caller }) func getAllPosts() : async [Post] {
    posts.values().toArray().sort();
  };

  public shared ({ caller }) func likePost(postId : PostId) : async () {
    if (not posts.containsKey(postId)) {
      Runtime.trap("Post does not exist");
    };

    let currentLikes = switch (likes.get(postId)) {
      case (null) { Set.empty<UserId>() };
      case (?set) { set };
    };

    currentLikes.add(caller);
    likes.add(postId, currentLikes);

    let notification : Notification = {
      id = nextNotificationId;
      userId = posts.get(postId).unwrap().author;
      message = "Your post was liked!";
      timestamp = Time.now();
      read = false;
    };
    nextNotificationId += 1;

    let userNotifications = switch (notifications.get(notification.userId)) {
      case (null) { [notification] };
      case (?existing) { existing.concat([notification]) };
    };

    notifications.add(notification.userId, userNotifications);
  };

  public shared ({ caller }) func addComment(postId : PostId, content : Text) : async CommentId {
    if (not posts.containsKey(postId)) {
      Runtime.trap("Post does not exist");
    };

    let commentId = nextCommentId;
    nextCommentId += 1;

    let comment : Comment = {
      id = commentId;
      postId;
      author = caller;
      content;
      timestamp = Time.now();
    };

    comments.add(commentId, comment);

    let notification : Notification = {
      id = nextNotificationId;
      userId = posts.get(postId).unwrap().author;
      message = "Your post received a new comment!";
      timestamp = Time.now();
      read = false;
    };
    nextNotificationId += 1;

    let userNotifications = switch (notifications.get(notification.userId)) {
      case (null) { [notification] };
      case (?existing) { existing.concat([notification]) };
    };

    notifications.add(notification.userId, userNotifications);

    commentId;
  };

  public shared ({ caller }) func followUser(userIdToFollow : UserId) : async () {
    if (caller == userIdToFollow) {
      Runtime.trap("Cannot follow yourself");
    };

    let currentFollowers = switch (followers.get(userIdToFollow)) {
      case (null) { Set.empty<UserId>() };
      case (?set) { set };
    };

    currentFollowers.add(caller);
    followers.add(userIdToFollow, currentFollowers);
  };

  public query ({ caller }) func getNotifications() : async [Notification] {
    switch (notifications.get(caller)) {
      case (null) { [] };
      case (?notifs) { notifs.sort() };
    };
  };

  public shared ({ caller }) func addMessage(content : Text) : async () {
    let message : Message = {
      sender = caller;
      content;
      timestamp = Time.now();
    };

    let currentHistory = switch (chatHistory.get(caller)) {
      case (null) { [message] };
      case (?existing) { existing.concat([message]) };
    };

    chatHistory.add(caller, currentHistory);
  };

  public query ({ caller }) func getChatHistory() : async [Message] {
    switch (chatHistory.get(caller)) {
      case (null) { [] };
      case (?history) { history };
    };
  };
};
