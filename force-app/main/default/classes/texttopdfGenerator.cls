public class texttopdfGenerator {
	public class Input {
        
    }
    
	@InvocableMethod()
    public static List<Blob> generateSamplePDF() {
        // Create a sample text
        String sampleText = 'This is a sample PDF document created in Apex with dummy text.';

        // Create a PDF content with the sample text
        String pdfContent = '%PDF-1.4\n' +
                            '1 0 obj\n' +
                            '<< /Title (Sample PDF) /Creator (Apex) >>\n' +
                            'endobj\n' +
                            '2 0 obj\n' +
                            '<< /Type /Pages /Parent 1 0 R /MediaBox [0 0 612 792] >>\n' +
                            'endobj\n' +
                            '3 0 obj\n' +
                            '<< /Font << /F1 4 0 R >> >>\n' +
                            'endobj\n' +
                            '4 0 obj\n' +
                            '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\n' +
                            'endobj\n' +
                            '5 0 obj\n' +
                            '<< /Length 58 >>\n' +
                            'stream\n' +
                            'BT /F1 12 Tf 72 720 Td (' + sampleText + ') Tj ET\n' +
                            'endstream\n' +
                            'endobj\n' +
                            'xref\n' +
                            '0 6\n' +
                            '0000000000 65535 f \n' +
                            '0000000010 00000 n \n' +
                            '0000000075 00000 n \n' +
                            '0000000122 00000 n \n' +
                            '0000000171 00000 n \n' +
                            '0000000304 00000 n \n' +
                            'trailer\n' +
                            '<< /Size 6 /Root 1 0 R >>\n' +
                            'startxref\n' +
                            '429\n' +
                            '%%EOF';

        // Convert the PDF content to Blob
        Blob pdfBlob = Blob.valueOf(pdfContent);

        return new List<Blob>{pdfBlob};
    }
}