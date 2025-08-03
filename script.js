    document.getElementById('confirmPassword').addEventListener('input', function() {
        validateForm();
    });

    function validateForm(){
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const submitBtn = document.getElementById('submitBtn');
        const errorElement = document.getElementById('passwordError');

        let isValid = true;

        if(!password || !confirmPassword) {
            isValid = false;
        }

        if(password !== confirmPassword){
            errorElement.textContent = 'Passwords do not match';
            errorElement.classList.remove('success');
            errorElement.classList.add('error');
            isValid = false;
        } else{
            errorElement.textContent = 'Passwords match';
            errorElement.classList.remove('error');
            errorElement.classList.add('success');
        }

        if(isValid) {
            submitBtn.classList.add('enabled');
            submitBtn.disabled = false;
        }else{
            submitBtn.classList.remove('enabled');
            submitBtn.disabled = true;  
        }
    }

    function acknowledge(){
        alert('Registration Complete, Interface Coming soon');
    }