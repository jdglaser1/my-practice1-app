// app/components/ParentWithCallback.jsx
'use client'

import {useState} from 'react'
import Child from './ChildSender'

export default function ParentWithCallback(){
    const [msg,setMsg] = useState('')
    const handleSend =(text) => setMsg(text)
    return(
        <div>
            <h1>Parent</h1>
            <p>From child: {msg}</p>
            <Child onSend={handleSend} />
        </div>
    )
}