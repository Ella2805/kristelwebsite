document.getElementById("downloadBtn").addEventListener("click", function() {
    const element = document.getElementById("content");
    const opt = {
        margin: 0.5,                 // in inches
        filename: 'Kristel_Severino_Profile.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' } // standard, safe
    };
    html2pdf().set(opt).from(element).save();
});
