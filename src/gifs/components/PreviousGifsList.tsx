
interface Props {
    gifslist: string[];

    onLabelClicked?: (term: string) => void;
}


export const PreviousGifsList = ({gifslist, onLabelClicked}:Props) => {
    return (
        <div className="previous-searches">
            <h2>Busquedas anteriores</h2>
            <ul className="previous-searches-list">
                {
                    gifslist.map((gif, index) => (
                        <li key={index} onClick={() => onLabelClicked && onLabelClicked(gif)}>{gif}</li>
                    ))
                }
            </ul>
        </div>)
}
