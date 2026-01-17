import React, {useMemo, useRef, useState} from 'react';
import Counter from "./components/Counter";
import ClassCounter from "./components/ClassCounter";
import './styles/App.css';
import PostItem from "./components/PostItem";
import PostList from "./components/PostList";
import MyButton from "./components/UI/button/MyButton";
import MyInput from "./components/UI/input/MyInput";
import PostForm from "./components/PostForm";
import MyDropdown from "./components/UI/dropdown/MyDropdown";
import PostFilter from "./components/PostFilter";

function App() {
    const [value, setValue] = useState('Текст в инпуте');

    const [posts, setPosts] = useState([
        {id: 1, title: "аа", body: 'бб'},
        {id: 2, title: "бб", body: 'аа'},
        {id: 3, title: "вв", body: 'гг'},
        {id: 4, title: "гг", body: 'вв'},
        {id: 5, title: "дд", body: 'ее'},
    ]);

    const [filter, setFilter] = useState({sort: '', query: ''});

    const sortedPosts = useMemo(() => {
        console.log('Функция getSortedPosts отработала');

        if (filter.sort) {
            return [...posts].sort((a, b) => a[filter.sort].localeCompare(b[filter.sort]));
        }

        return posts;
    }, [filter.sort, posts]);

    const sortedAndSearchedPosts = useMemo(() => {
        return sortedPosts.filter(post => post.title.toLowerCase().includes(filter.query));
    }, [filter.query, sortedPosts]);

    // const [posts1, setPosts1] = useState([
    //     {id: 1, title: "Python 1", body: 'Description 1'},
    //     {id: 2, title: "Python 2", body: 'Description 2'},
    //     {id: 3, title: "Python 3", body: 'Description 3'},
    //     {id: 4, title: "Python 4", body: 'Description 4'},
    //     {id: 5, title: "Python 5", body: 'Description 5'},
    // ]);

    const createPost = (newPost) => {
        setPosts([...posts, newPost]);
    }

    const removePost = (post) => {
        setPosts(posts.filter((p) => p.id !== post.id))
    }

    return (
    <div className="App">
        {/*<h2>{value}</h2>*/}
        {/*<input*/}
        {/*    type="text"*/}
        {/*    value={value}*/}
        {/*    onChange={event => setValue(event.target.value)}*/}
        {/*/>*/}

        <PostForm create={createPost}/>

        <hr style={{margin: '15px 0'}}/>

        <PostFilter
            filter={filter}
            setFilter={setFilter}
        />

        <PostList remove={removePost} posts={sortedAndSearchedPosts} title="Посты про js"/>

    </div>
  );
}

export default App;
