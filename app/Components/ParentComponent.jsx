//app/components/ParentComponent.jsx

'use client'

import Child from './ChildComponent'

export default function ParentComponent(){
    const message = 'Hello from the parent component!'
    return(
        <div>
            <h1>Parent</h1>
            <Child message= {message}/>
        </div>
    )
}