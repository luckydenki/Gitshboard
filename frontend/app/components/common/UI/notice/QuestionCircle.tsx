import React, { useState } from "react";
import { BsQuestionCircleFill } from "react-icons/bs";


interface QuestionCircleProps{
    children  : React.ReactNode
}


/**
 * 호버링 시 도움말이 표시 되는 작은 물음표 서클입니다.
 * 
 * @returns 
 */
export default function QuestionCircle({children} : QuestionCircleProps){
    const [isVisible, setIsVisible] = useState(false);

    return(
       <div>
                        <BsQuestionCircleFill
                            onMouseEnter={()=>{
                                console.log("안뇽")
                                setIsVisible(true);
                            }}
                            onMouseLeave={()=>{
                                setIsVisible(false);
                            }}
                        />

                        {
                            isVisible &&
                            (
                                <div className="absolute bg-panel panel-p-mini border-gray-300">
                                    {children}
                                </div>
                            )

                        }
                    </div>
    )
}