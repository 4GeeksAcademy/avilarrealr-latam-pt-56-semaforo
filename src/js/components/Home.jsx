import React from "react";
import { useState } from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";
import { Circle } from "./Circle";





//create your first component
const Home = () => {


	const [activeCircleId, setActiveCircleId] = useState(null);



	return (
		<div className="container">
			{/* Cable del semaforo */}
			<div className="row">
				<div className="col d-flex justify-content-center">
					<div className="bg-dark" style={{ width: '10px', height: '350px' }}></div>
				</div>
			</div>
			{/* Cuerpo del semaforo */}
			<div className="row">
				<div className="col d-flex justify-content-center align-items-center">
					<div className="bg-dark gap-3 rounded-5 d-flex flex-column justify-content-center align-items-center" style={{ width: '250px', height: '650px' }}>


						<Circle
							id="redColor"
							bgColor="bg-danger"
							onClick={() => setActiveCircleId("redColor")}
							isActive={activeCircleId === "redColor"}
						/>


						<Circle
							id="yellowColor"
							bgColor="bg-warning"
							onClick={() => setActiveCircleId("yellowColor")}
							isActive={activeCircleId === "yellowColor"}
						/>


						<Circle
							id="greenColor"
							bgColor="bg-success"
							onClick={() => setActiveCircleId("greenColor")}
							isActive={activeCircleId === "greenColor"}
						/>
					</div>

				</div>
			</div>
		</div >

	);
};

export default Home;