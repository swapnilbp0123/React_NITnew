const Cartoon = ({title,year}) =>
{
    return(
        <div className="p-5 border border-black-300 rounded rounded-3x-1 flex flex-col gap-2 animate-bounce">
         <h2>{title}</h2>
         <p>{year}</p>
        </div>
    )
}
export default Cartoon;