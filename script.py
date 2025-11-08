
import pandas as pd
import openpyxl

# Load the Excel file
file_path = "GF-ALUMNI-DATA_FINAL_3140.xlsx"
excel_file = pd.ExcelFile(file_path)

# Get sheet names
print("Sheet names:")
print(excel_file.sheet_names)

# Load the first sheet to examine data structure
df = pd.read_excel(file_path, sheet_name=0)
print("\nFirst sheet shape:", df.shape)
print("\nColumn names:")
print(df.columns.tolist())
print("\nFirst few rows:")
print(df.head(10))
print("\nData types:")
print(df.dtypes)
print("\nBasic statistics:")
print(df.describe())
