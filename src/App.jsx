import React from 'react';
import ProfileCard from './components/ProfileCard';
import './index.css';


export default function App(){
return (
<main style={{display:'grid',placeItems:'center',minHeight:'100vh',padding:20,background:'#f6f8fb'}}>
<div style={{textAlign:'center',marginBottom:20}}>
<h1 style={{margin:0}}>Simple Profile Card</h1>
<p style={{margin:0,color:'#555'}}>Shows name, age and location with inline + external CSS</p>
</div>


<ProfileCard name="Anitha (Ani)" age={28} location="Bengaluru, India" />
</main>
);
}