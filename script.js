let supabaseKey = 'sb_publishable_GODazMfbV7SsVOgKC_0PyA_4w00tJK0'
let supabaseUrl = 'https://wojmunpdbyqcamahsfvd.supabase.co'

const _supabase = supabase.createClient(supabaseUrl, supabaseKey) //_bu belgi malumotlar bazasidan kelayotganini bildiradi

let nameInput = document.getElementById('ism')
let hobbyInput = document.getElementById('hobby')
let ageInput = document.getElementById('yosh')

async function Yuborish() {
    event.preventDefault()  // sahifa yangilanmaydi
    const ismi = nameInput.value.trim()
    const hobby = hobbyInput.value.trim()
    const yosh = ageInput.value.trim()

    if (!ismi && !hobby && !yosh) {
        alert("Iltimos maydonlarni to'ldiring😎...")
        return //pastdagi Yuborish function ishlatmaydi ishni shu yerda tugatadi
    }
    const { data, error } = await _supabase
        .from('supabase-bilan') //jadval nomi yozilishi kerak
        .insert([
            {
                ism: ismi,
                hobbiy: hobby,
                yosh: yosh
            }
        ])
    if (error) {
        return alert("Xatolik yuz berdi tekshiring 🙄")
    }
    else {
        alert("Ma'lumot bazaga qo'shildi 🎉")
        nameInput.value = ""
        hobbyInput.value = ""
        ageInput.value = ""
    }
}

async function Olish() {
    const { data, error } = await _supabase
        .from('supabase-bilan')
        .select('*')
    // console.log(data);
    if (error) {
        alert("Ma'lumot kelmay qoldiii...")
        console.error(error)
    }
    else {
        alert("Ma'lumot keldi olingey")
        let list = document.getElementById('list')
        let html = ""
        data.forEach(qator => {
            if (!qator.ism) return;
            html += `
                <li>
                    <p>👤 ${qator.ism.toUpperCase()}</p>
                    <p>🎮 <b>Hobby:</b> ${qator.hobbiy}</p>
                    <p>🎂 <b>Yosh:</b> ${qator.yosh}</p>
                </li>
            `
        });
        list.innerHTML = html
    }
}
Olish()