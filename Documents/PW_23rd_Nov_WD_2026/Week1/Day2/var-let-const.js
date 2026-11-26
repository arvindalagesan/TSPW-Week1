const browserVersion = "Chrome"

function getBrowserVersion(){

if( browserVersion === "Chrome")
{
    //let browserVersion = "Edge"
    var browserVersion = "Firefox"
    console.log("inside the if statement is", browserVersion)
}
console.log("outside the if block is", browserVersion)

}
getBrowserVersion()