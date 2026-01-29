
function scrollRightt()
{
    let Hero1 = document.getElementById("hero1");
    let Hero2 = document.getElementById("hero2");
    let Hero3 = document.getElementById("hero3");
    if(Hero1.style.display === 'flex')
        {
            Hero1.style.display = "none";
            Hero2.style.display = "flex";
        }
    else if(Hero2.style.display === 'flex')
        {
            Hero2.style.display = "none";
            Hero3.style.display = "flex";
        }
    else if(Hero3.style.display === 'flex')
        {
            Hero3.style.display = "none";
            Hero1.style.display = "flex";
        }
    else
        {
            Hero1.style.display = "flex"
        }
}

function scrollLeftt()
{
    let Hero1 = document.getElementById("hero1");
    let Hero2 = document.getElementById("hero2");
    let Hero3 = document.getElementById("hero3");
    if(Hero1.style.display === 'flex')
        {
            Hero1.style.display = 'none';
            Hero3.style.display = 'flex';
        }
    else if(Hero2.style.display === 'flex')
        {
            Hero2.style.display = 'none';
            Hero1.style.display = 'flex';
        }
    else if(Hero3.style.display === 'flex')
        {
            Hero3.style.display = 'none';
            Hero2.style.display = 'flex';
       }
    else
        {
            Hero1.style.display = 'flex'
        }
}

