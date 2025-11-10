import React from 'react'
import { IoSearchSharp } from "react-icons/io5";

const Search = ({ handleSearch }) => {


    return (
        <div>
            <input type="text" placeholder='Search with title'
                onChange={(e) => handleSearch(e.target.value)} />
            <IoSearchSharp />
        </div>
    )
}

export default Search