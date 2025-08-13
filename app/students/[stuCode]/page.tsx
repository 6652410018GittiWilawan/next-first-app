export default function page({params}:{params:{stuCode:string}}){

    const{stuCode} = params
return(
    <div>
        <h1 className="text-2xl text-center">
            สวัสดี นศ. รหัส : {stuCode}
        </h1>
        <hr/>
        <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore harum, numquam reprehenderit aperiam dolorem necessitatibus temporibus distinctio nam neque voluptas quaerat cupiditate ad ullam saepe quas, nesciunt mollitia veritatis enim!
        </p>
    </div>
)
}