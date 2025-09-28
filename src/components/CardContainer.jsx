import Card from "./Card";
import '../styles.css';

function chunkIntoGrid(arr, rows, cols) {
  const grid = [];
  let index = 0;

  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      row.push(arr[index]);
      index++;
    }
    grid.push(row);
  }

  return grid;
}

function CardContainer({ cards, updateScore }) {
    const numRow = 7;
    const numCol = 5;

    if (cards.length === 0) return null;

    const grid = chunkIntoGrid(cards, numRow, numCol);
    return (
        <div className="card-container">
                {
                    grid.map((_, rowIndex) => (
                        <div key={rowIndex} className="card-row-container">
                            {
                                _.map(
                                    (card, colIndex) => 
                                    (
                                        <div key={colIndex} className="card-row-container">
                                            <Card imageUrl={card.imageUrl} name={card.name} updateScore={updateScore} />
                                        </div>
                                    )
                                ) 
                            }
                        </div>
                    ))
                }
            
        </div>
    )    
}

export default CardContainer;