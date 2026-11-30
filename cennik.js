const statusInfo=document.getElementById('status');
const tbody=document.getElementById('cennik-body');

async function wczytajUslugi() { 
    try { 
        const odpowiedz = await fetch('api.php'); 
        if (!odpowiedz.ok) throw new Error('HTTP ' + odpowiedz.status);
        pokazTabele(await odpowiedz.json());
    } catch (blad) {
        statusInfo.textContent = 'Nie udało się wczytać cennika.';
    } 
    }

    function pokazTabele(uslugi){
        tbody.innerHTML='';
        for(const usluga of uslugi){
            const tr=document.createElement('tr');
            const tdNazwa=document.createElement('td');
            tdNazwa.textContent=usluga.nazwa;
            const tdCena=document.createElement('td');
            tdCena.textContent=usluga.cena+' zł';
            tr.append(tdNazwa, tdCena);
            tbody.append(tr);
        }
    }
    wczytajUslugi();