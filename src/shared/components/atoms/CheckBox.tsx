import React from 'react';
import { Check } from 'lucide-react'; // أو CheckIcon حسب المكتبة لديكِ

interface CheckBoxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id?: string;
}

export default function CheckBox({ id = "terms", ...rest }: CheckBoxProps) {
  return (
    <div className="relative flex items-center justify-center w-5 h-5 cursor-pointer">
      
      <input 
        type="checkbox" 
        id={id}
        className="peer appearance-none w-5 h-5 border-2 border-indigo-600 rounded-sm bg-white checked:bg-indigo-600 checked:border-indigo-600 cursor-pointer transition-all outline-none"
        {...rest}
      />
      
      
      <Check 
        className="absolute w-3.5 h-3.5 text-white pointer-events-none hidden peer-checked:block" 
        strokeWidth={3}
      />
    </div>
  );
}