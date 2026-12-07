
function handleShow(e){

    e.preventDefault();

    console.log(e)

    console.log(e.target[0].value)

    console.log(e.target[1].value)

    console.log(e.target[2].value)

    let email = e.target[1].value
    let temp = email.split("@")

    const domain = temp[1]

    console.log(domain)
}