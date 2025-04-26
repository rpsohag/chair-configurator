import chairImg from "./../../assets/images/chair.png";
import skirtImg from "./../../assets/images/skirt.png";
import {Skirt} from "./Skirt";
import {Chair} from "./Chair";

export const modelsList = [
    {
        id: 1,
        name: "Chair",
        component: Chair,
        image: chairImg,

    },
    {
        id: 2,
        name: "Skirt",
        component: Skirt,
        image: skirtImg,
    }
]