function launchBrowser(browserName){

    if (browserName === "Chrome")
    {
        console.log("The browserName is", browserName)
    }
    else
    {
        console.log("The browserName is not", browserName)
    }
}
launchBrowser("Chrome")


function runTests(testType){

    
    switch(testType){
        case "smoke":
        console.log("smoke test")
        break

        case "sanity":
        console.log("sanity test")
        break

        case "regression":
        console.log("regression test")
        break

        default:
        console.log("smoke test")
    }

}
runTests()