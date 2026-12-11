// Järjestys: C, G, D, A, E, H, Fis, Des, As, Es, B, F.
// Jokainen rivi sisältää duuri- ja mollinimen.
const savelnimet = {
    latinalainen: [
        ["Do", "Lam"], ["Sol", "Mim"], ["Re", "Sim"],
        ["La", "Fa♯m"], ["Mi", "Do♯m"], ["Si", "Sol♯m"],
        ["Fa♯/Sol♭", "Re♯m"], ["Re♭/Do♯", "Si♭m"],
        ["La♭/Sol♯", "Fam"], ["Mi♭/Re♯", "Dom"],
        ["Si♭", "Solm"], ["Fa", "Rem"]
    ],
    anglosaksinen: [
        ["C", "Am"], ["G", "Em"], ["D", "Bm"],
        ["A", "F♯m"], ["E", "C♯m"], ["B", "G♯m"],
        ["F♯/G♭", "D♯m"], ["D♭/C♯", "B♭m"],
        ["A♭/G♯", "Fm"], ["E♭/D♯", "Cm"],
        ["B♭", "Gm"], ["F", "Dm"]
    ],
    saksalainen: [
        ["C", "Am"], ["G", "Em"], ["D", "Hm"],
        ["A", "Fism"], ["E", "Cism"], ["H", "Gism"],
        ["Fis/Ges", "Dism"], ["Des/Cis", "Bm"],
        ["As/Gis", "Fm"], ["Es/Dis", "Cm"],
        ["B", "Gm"], ["F", "Dm"]
    ]
};
