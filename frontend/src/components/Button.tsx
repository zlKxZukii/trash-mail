const Button = () => {

    function test() {
        console.log("hey")
    }
  return (
    <button className="m-1 border-2 rounded border-cyan-500" type="button" onClick={test}>
        das ist der button
    </button>
  )
}

export default Button
