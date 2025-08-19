import  z  from "zod";

export default function Page() {

    let datamentah = {
        nama: 'Rakan Nadhif',
        umur: 20,
        email: 'rakan',
        hobi: ['coding', 'maingame']

        let rules = z.object({
            nama: z.string().min(3),
            umur: z.number(),
            email: z.string().email(),
            hobi: z.array(z.string())
        })
    }
}

