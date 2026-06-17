import fitz
from io import BytesIO
from django.core.files.base import ContentFile


def generate_pdf_thumbnail(pdf_file):
    pdf = fitz.open(stream=pdf_file.read(), filetype="pdf")

    page = pdf.load_page(0)

    pix = page.get_pixmap(matrix=fitz.Matrix(2, 2))

    image_data = pix.tobytes("png")

    return ContentFile(image_data)