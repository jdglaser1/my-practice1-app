// app/components/UserProfile.jsx

'use client'
import{useState} from 'react'

export default function UserProfile(){
    const [profile, setProfile] = useState({
        name: 'Alice',
        age: 25,
        location: 'Tamps',
        preference: {theme: 'light', notifications: true}

    })

    const birthday = () =>
        setProfile(prev =>({ ... prev, age: prev.age +1}))

    return(
        <div>
            {/* There was more code here I didn't quite catch, find on tophat */}
        </div>
    )

}