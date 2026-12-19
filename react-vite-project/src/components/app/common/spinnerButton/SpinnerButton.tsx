
import "./SpinnerButton.css"
import spinner from "../../../../assets/spinner.webp"
import type { MouseEventHandler } from "react"
interface SpinnerButton 
{
    isSubmitting:boolean,
    buttonText:string,
    spinnerText:string
    onClick?:MouseEventHandler<HTMLButtonElement>
}

export default function SpinnerButton(props: SpinnerButton) {
    const {isSubmitting, buttonText, spinnerText,onClick} = props


    return (
        <div className="SpinnerButton">
            {!isSubmitting && <button onClick={onClick}>{buttonText}</button>}
            {isSubmitting && <p>{spinnerText} <i><img src={spinner}/></i></p>}

        </div>


    )
}