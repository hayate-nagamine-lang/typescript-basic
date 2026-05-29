type Post = {
 id: number;          // id
 title: string;       // タイトル
 body: string;        // 本文
 published: boolean;  // 公開済みかどうか
};


//編集中
type PartialPost = Partial<Post>;

//一般表示用
type Todo = Pick<Post, 'id' | 'title'>;

//公開済み
type ReadonlyPost = Readonly<Post>;

