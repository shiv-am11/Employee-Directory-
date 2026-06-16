import React, { useState } from 'react'
import { Search  } from 'lucide-react';
import "./searchBar.css"

const SearchBar = ({search,setSearch}) => {
  return (
    <div className='searchBox'>
    <Search/>
    <input className='search' type="text" placeholder='Search by name or department...' value={search} onChange={(e)=>setSearch(e.target.value)} />
    </div>
  )
}

export default SearchBar;