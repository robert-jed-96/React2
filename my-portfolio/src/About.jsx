import ProfilePic from "./assets/Robert.jpg"

export default function About() {
  return (
  <>
    <h1>About Me</h1>
    <img src={ProfilePic} alt="" style={{ width: '300px', height: 'auto' }} />
    <p>My name is Robert. And I have studied Frontend Developing during the autumn term of 2026. I have made this page from React.</p>
  </>
  )
}