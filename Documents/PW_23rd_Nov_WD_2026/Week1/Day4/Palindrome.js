    function Palindrome(Pal)
    {
        Pal = Pal.toLowerCase()
        Pal1 = Pal.split("")
        let reversed = ""
        
    for(i=Pal1.length-1;i>=0;i--)
    {
        reversed = reversed+Pal1[i]
    }

    if(reversed===Pal)
    {
        console.log("It is a Palindrome")
        
    }
    else
    {
        console.log("It is not a Palindrome")
        
    }
        
    }
    Palindrome("Madame")