export default function page({params}:{params:{teacherID:string}}){

    const{teacherID} = params
return(
    <div>
        <h1 className="text-2xl text-center">
            สวัสดี อาจารย์ รหัส : {teacherID}
        </h1>
        <hr/>
        <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore harum, numquam reprehenderit aperiam dolorem necessitatibus temporibus distinctio nam neque voluptas quaerat cupiditate ad ullam saepe quas, nesciunt mollitia veritatis enim!
        </p>
    </div>
)
}