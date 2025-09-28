import '../styles.css';

function Card({ imageUrl, name, updateScore }) {
 return  (
  <button className='card' onClick={() => updateScore(name)}>
    <img src={imageUrl} alt={name} />
    <div className='card-name'>{name}</div>
  </button>
 );
}

export default Card;