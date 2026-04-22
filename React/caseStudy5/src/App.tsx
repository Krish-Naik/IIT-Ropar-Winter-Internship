import { CommentBox } from "./components/CommentBox";

function App() {

  return (
    <>
      <CommentBox onPost = {(msg) => alert(msg)}/>
    </>
  )
}

export default App
