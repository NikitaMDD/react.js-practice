import React from 'react';
import MyInput from "./UI/input/MyInput";
import MyDropdown from "./UI/dropdown/MyDropdown";

const PostFilter = ({filter, setFilter, }) => {
    return (
        <div>
            <MyInput
                placeholder="Поиск..."
                value={filter.query}
                onChange={event => setFilter({...filter, query: event.target.value})}
            />

            <MyDropdown
                options=
                    {
                        [
                            {
                                value: 'title',
                                name: 'По названию'
                            },
                            {
                                value: 'body',
                                name: 'По описанию'
                            }
                        ]
                    }
                defaultValue='Сортировка по'
                value={filter.sort}
                onChange={selectedSort => setFilter({...filter, sort: selectedSort})}
            />
        </div>
    );
};

export default PostFilter;