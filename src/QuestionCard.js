import    React   from   'react'

export   function   QuestionCard   (   {   questionText   ,   optionsList   ,   selectedOption   ,   onOptionClick   }   )   {
    return   (



        <div   style={ {   marginBottom:   24   ,   fontSize:   20   ,   fontWeight:   600   ,   color:   '#212529'   ,   textAlign:   'center'   } }   >
            { questionText }


            <div   style={ {   display:   'flex'   ,   flexDirection:   'column'   ,   gap:   18   ,   marginTop:   18   } }   >

                { optionsList . map ( (   opt   ,   idx   )   =>   (
                    <button


                        key={ idx }
                        onClick={ (   )   =>   onOptionClick ( idx ) }
                        style={ {


                            padding:   '14px'   ,
                            background:   selectedOption === idx ? '#d1e7dd' : '#f8f9fa'   ,
        border:   selectedOption === idx ? '2px solid #0d6efd' : '1px solid #dee2e6'   ,
    cursor:   'pointer'   ,


                            textAlign:   'left'   ,
                            borderRadius:   8   ,


                            fontSize:   16   ,
           fontWeight:   500   ,


                            boxShadow:   selectedOption === idx ? '0 2px 8px rgba(13,110,253,0.08)' : 'none'   ,
                 transition:   'all 0.2s'


                        } }
                    >
                        { opt }
                    </button>


                ) ) }

                
            </div>
        </div>
    )
}
