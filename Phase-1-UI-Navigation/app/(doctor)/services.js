
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

const initialServices = [
  {
    id: "s1",
    name: "General Consultation",
    description: "General health concerns and medical advice",
    duration: 20,
    fee: 1500,
    enabled: true,
  },
  {
    id: "s2",
    name: "Follow-up Visit",
    description: "Review progress and ongoing treatment",
    duration: 15,
    fee: 1000,
    enabled: true,
  },
  {
    id: "s3",
    name: "Routine Checkup",
    description: "Regular health examination",
    duration: 30,
    fee: 2000,
    enabled: true,
  },
  {
    id: "s4",
    name: "Specialist Consultation",
    description: "Detailed consultation for specific concerns",
    duration: 40,
    fee: 2500,
    enabled: false,
  },
];

export default function DoctorServices() {
  const [services, setServices] = useState(initialServices);

  const [showAddForm, setShowAddForm] = useState(false);
  const [serviceToDelete, setServiceToDelete] = useState(null);
  const [editingServiceId, setEditingServiceId] = useState(null);

  const [serviceName, setServiceName] = useState("");
  const [serviceDescription, setServiceDescription] = useState("");
  const [serviceDuration, setServiceDuration] = useState("");
  const [serviceFee, setServiceFee] = useState("");
  const [formError, setFormError] = useState("");

  const activeCount = services.filter(
    (service) => service.enabled
  ).length;

  // Reset the form
  const resetForm = () => {
    setServiceName("");
    setServiceDescription("");
    setServiceDuration("");
    setServiceFee("");
    setEditingServiceId(null);
    setFormError("");
  };

  // Open Add Service modal
  const openAddForm = () => {
    resetForm();
    setShowAddForm(true);
  };

  // Close Add/Edit modal
  const closeAddForm = () => {
    setShowAddForm(false);
    resetForm();
  };

  // Enable or disable a service
  const toggleService = (id) => {
    setServices((previousServices) =>
      previousServices.map((service) =>
        service.id === id
          ? { ...service, enabled: !service.enabled }
          : service
      )
    );
  };

  // Open Edit modal with existing service information
  const editService = (service) => {
    setEditingServiceId(service.id);
    setServiceName(service.name);
    setServiceDescription(service.description);
    setServiceDuration(String(service.duration));
    setServiceFee(String(service.fee));
    setFormError("");
    setShowAddForm(true);
  };

  // Save new service or update existing service
  const addService = () => {
    if (
      !serviceName.trim() ||
      !serviceDescription.trim() ||
      !serviceDuration.trim() ||
      !serviceFee.trim()
    ) {
      setFormError("Please fill in all fields.");
      return;
    }

    const duration = Number(serviceDuration);
    const fee = Number(serviceFee);

    if (!Number.isInteger(duration) || duration <= 0) {
      setFormError("Duration must be a positive whole number.");
      return;
    }

    if (!Number.isFinite(fee) || fee < 0) {
      setFormError("Please enter a valid consultation fee.");
      return;
    }

    if (editingServiceId) {
      setServices((previousServices) =>
        previousServices.map((service) =>
          service.id === editingServiceId
            ? {
                ...service,
                name: serviceName.trim(),
                description: serviceDescription.trim(),
                duration,
                fee,
              }
            : service
        )
      );
    } else {
      const newService = {
        id: Date.now().toString(),
        name: serviceName.trim(),
        description: serviceDescription.trim(),
        duration,
        fee,
        enabled: true,
      };

      setServices((previousServices) => [
        ...previousServices,
        newService,
      ]);
    }

    closeAddForm();
  };

  // Open Delete confirmation modal
  const deleteService = (service) => {
    setServiceToDelete(service);
  };

  // Confirm deletion
  const confirmDeleteService = () => {
    if (!serviceToDelete) return;

    const deletedId = serviceToDelete.id;

    setServices((previousServices) =>
      previousServices.filter(
        (service) => service.id !== deletedId
      )
    );

    if (editingServiceId === deletedId) {
      closeAddForm();
    }

    setServiceToDelete(null);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F5F8FA"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backText}>‹</Text>
          </Pressable>

          <View style={styles.headerText}>
            <Text style={styles.tag}>
              QLess · DOCTOR PORTAL
            </Text>
            <Text style={styles.title}>Manage Services</Text>
            <Text style={styles.subtitle}>
              Configure your consultation options
            </Text>
          </View>
        </View>

        {/* Overview */}
        <View style={styles.overviewCard}>
          <View>
            <Text style={styles.overviewLabel}>
              AVAILABLE SERVICES
            </Text>

            <Text style={styles.overviewValue}>
              {activeCount} of {services.length}
            </Text>

            <Text style={styles.overviewSubtitle}>
              Services patients can currently book
            </Text>
          </View>

          <View style={styles.overviewIcon}>
            <Text style={styles.overviewSymbol}>✚</Text>
          </View>
        </View>

        {/* Section Heading */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>
              Your Consultation Services
            </Text>

            <Text style={styles.sectionSubtitle}>
              Manage availability for each service
            </Text>
          </View>
        </View>

        {/* Add Service Button */}
        <Pressable
          style={styles.addServiceButton}
          onPress={openAddForm}
        >
          <Text style={styles.addServiceButtonText}>
            + Add New Service
          </Text>
        </Pressable>

        {/* Service Cards */}
        {services.map((service) => (
          <View key={service.id} style={styles.serviceCard}>
            <View style={styles.serviceTop}>
              <View style={styles.serviceIcon}>
                <Text style={styles.serviceIconText}>✚</Text>
              </View>

              <View style={styles.serviceInfo}>
                <Text style={styles.serviceName}>
                  {service.name}
                </Text>

                <Text style={styles.serviceDescription}>
                  {service.description}
                </Text>
              </View>
            </View>

            <View style={styles.serviceDetails}>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>
                  DURATION
                </Text>

                <Text style={styles.detailValue}>
                  {service.duration} min
                </Text>
              </View>

              <View style={styles.detailDivider} />

              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>
                  CONSULTATION FEE
                </Text>

                <Text style={styles.detailValue}>
                  Rs. {service.fee.toLocaleString("en-PK")}
                </Text>
              </View>
            </View>

            {/* Card Footer */}
            <View style={styles.cardFooter}>
              <View
                style={[
                  styles.statusBadge,
                  service.enabled
                    ? styles.activeBadge
                    : styles.inactiveBadge,
                ]}
              >
                <View
                  style={[
                    styles.statusDot,
                    service.enabled
                      ? styles.activeDot
                      : styles.inactiveDot,
                  ]}
                />

                <Text
                  style={[
                    styles.statusText,
                    service.enabled
                      ? styles.activeText
                      : styles.inactiveText,
                  ]}
                >
                  {service.enabled ? "Active" : "Inactive"}
                </Text>
              </View>

              <View style={styles.actionButtons}>
                <Pressable
                  style={styles.editButton}
                  onPress={() => editService(service)}
                >
                  <Text style={styles.editButtonText}>
                    Edit
                  </Text>
                </Pressable>

                <Pressable
                  style={[
                    styles.toggleButton,
                    service.enabled
                      ? styles.disableButton
                      : styles.enableButton,
                  ]}
                  onPress={() => toggleService(service.id)}
                >
                  <Text
                    style={[
                      styles.toggleButtonText,
                      service.enabled
                        ? styles.disableButtonText
                        : styles.enableButtonText,
                    ]}
                  >
                    {service.enabled ? "Disable" : "Enable"}
                  </Text>
                </Pressable>

                <Pressable
                  style={styles.deleteButton}
                  onPress={() => deleteService(service)}
                >
                  <Text style={styles.deleteButtonText}>
                    Delete
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
        ))}

        {/* Empty State */}
        {services.length === 0 && (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>
              No Services Available
            </Text>

            <Text style={styles.emptyText}>
              Add a consultation service to get started.
            </Text>
          </View>
        )}

        {/* Information */}
        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>ⓘ</Text>

          <Text style={styles.infoText}>
            Only active services are intended to be available
            for patients when booking a consultation.
          </Text>
        </View>

        <Text style={styles.footer}>
          QLess · Healthcare, without the wait.
        </Text>
      </ScrollView>

      {/* Add / Edit Service Modal */}
      <Modal
        visible={showAddForm}
        transparent
        animationType="fade"
        onRequestClose={closeAddForm}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.formModalCard}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              <View style={styles.modalHeader}>
                <View style={styles.modalHeadingContainer}>
                  <Text style={styles.formTitle}>
                    {editingServiceId
                      ? "Edit Consultation Service"
                      : "New Consultation Service"}
                  </Text>

                  <Text style={styles.formSubtitle}>
                    Enter the consultation details below
                  </Text>
                </View>

                <Pressable
                  style={styles.closeButton}
                  onPress={closeAddForm}
                >
                  <Text style={styles.closeButtonText}>×</Text>
                </Pressable>
              </View>

              {/* Service Name */}
              <Text style={styles.inputLabel}>
                Service Name
              </Text>

              <TextInput
                style={styles.input}
                placeholder="e.g. Dental Consultation"
                placeholderTextColor="#9AA8B2"
                value={serviceName}
                onChangeText={setServiceName}
              />

              {/* Description */}
              <Text style={styles.inputLabel}>
                Description
              </Text>

              <TextInput
                style={[
                  styles.input,
                  styles.descriptionInput,
                ]}
                placeholder="Describe this consultation service"
                placeholderTextColor="#9AA8B2"
                value={serviceDescription}
                onChangeText={setServiceDescription}
                multiline
              />

              {/* Duration */}
              <Text style={styles.inputLabel}>
                Duration (minutes)
              </Text>

              <TextInput
                style={styles.input}
                placeholder="e.g. 20"
                placeholderTextColor="#9AA8B2"
                value={serviceDuration}
                onChangeText={setServiceDuration}
                keyboardType="number-pad"
              />

              {/* Fee */}
              <Text style={styles.inputLabel}>
                Consultation Fee (Rs.)
              </Text>

              <TextInput
                style={styles.input}
                placeholder="e.g. 1500"
                placeholderTextColor="#9AA8B2"
                value={serviceFee}
                onChangeText={setServiceFee}
                keyboardType="decimal-pad"
              />

              {/* Validation Error */}
              {formError ? (
                <Text style={styles.formError}>
                  {formError}
                </Text>
              ) : null}

              {/* Modal Actions */}
              <View style={styles.formActions}>
                <Pressable
                  style={styles.formCancelButton}
                  onPress={closeAddForm}
                >
                  <Text style={styles.formCancelText}>
                    Cancel
                  </Text>
                </Pressable>

                <Pressable
                  style={styles.saveButton}
                  onPress={addService}
                >
                  <Text style={styles.saveButtonText}>
                    {editingServiceId
                      ? "Update Service"
                      : "Save Service"}
                  </Text>
                </Pressable>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        visible={!!serviceToDelete}
        transparent
        animationType="fade"
        onRequestClose={() => setServiceToDelete(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.confirmCard}>
            <View style={styles.deleteIconCircle}>
              <Text style={styles.deleteIcon}>!</Text>
            </View>

            <Text style={styles.confirmTitle}>
              Delete Service?
            </Text>

            <Text style={styles.confirmMessage}>
              Are you sure you want to delete{" "}
              {serviceToDelete?.name}? This action cannot be
              undone.
            </Text>

            <View style={styles.confirmActions}>
              <Pressable
                style={styles.cancelButton}
                onPress={() => setServiceToDelete(null)}
              >
                <Text style={styles.cancelButtonText}>
                  Cancel
                </Text>
              </Pressable>

              <Pressable
                style={styles.confirmDeleteButton}
                onPress={confirmDeleteService}
              >
                <Text style={styles.confirmDeleteText}>
                  Delete
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F5F8FA",
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 35,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
    borderWidth: 1,
    borderColor: "#E5EDF0",
  },
  backText: {
    fontSize: 32,
    color: "#087E8B",
    marginTop: -5,
  },
  headerText: {
    flex: 1,
  },
  tag: {
    fontSize: 10,
    fontWeight: "800",
    color: "#087E8B",
    letterSpacing: 1.3,
    marginBottom: 5,
  },
  title: {
    fontSize: 25,
    fontWeight: "800",
    color: "#173042",
  },
  subtitle: {
    fontSize: 12,
    color: "#718096",
    marginTop: 4,
  },
  overviewCard: {
    backgroundColor: "#087E8B",
    borderRadius: 20,
    padding: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 28,
  },
  overviewLabel: {
    color: "#C7F0ED",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },
  overviewValue: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "800",
    marginTop: 7,
  },
  overviewSubtitle: {
    color: "#D7F2F0",
    fontSize: 11,
    marginTop: 4,
  },
  overviewIcon: {
    width: 55,
    height: 55,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  overviewSymbol: {
    color: "#087E8B",
    fontSize: 25,
    fontWeight: "800",
  },
  sectionHeader: {
    marginBottom: 15,
  },
  sectionTitle: {
    color: "#173042",
    fontSize: 17,
    fontWeight: "800",
  },
  sectionSubtitle: {
    color: "#82909C",
    fontSize: 11,
    marginTop: 4,
  },
  addServiceButton: {
    backgroundColor: "#087E8B",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 18,
  },
  addServiceButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },
  serviceCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 17,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E8EEF1",
  },
  serviceTop: {
    flexDirection: "row",
    alignItems: "center",
  },
  serviceIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#E6F5F4",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  serviceIconText: {
    color: "#087E8B",
    fontSize: 20,
    fontWeight: "800",
  },
  serviceInfo: {
    flex: 1,
  },
  serviceName: {
    color: "#173042",
    fontSize: 14,
    fontWeight: "800",
  },
  serviceDescription: {
    color: "#84919C",
    fontSize: 11,
    marginTop: 4,
    lineHeight: 16,
  },
  serviceDetails: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F7FAFB",
    borderRadius: 12,
    padding: 13,
    marginTop: 17,
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    color: "#8B98A3",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  detailValue: {
    color: "#173042",
    fontSize: 13,
    fontWeight: "800",
    marginTop: 6,
  },
  detailDivider: {
    width: 1,
    height: 30,
    backgroundColor: "#DDE6E9",
    marginHorizontal: 12,
  },
  cardFooter: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
    rowGap: 12,
  },
  actionButtons: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 7,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
  },
  activeBadge: {
    backgroundColor: "#DCFCE7",
  },
  inactiveBadge: {
    backgroundColor: "#F1F5F9",
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    marginRight: 6,
  },
  activeDot: {
    backgroundColor: "#16A34A",
  },
  inactiveDot: {
    backgroundColor: "#94A3B8",
  },
  statusText: {
    fontSize: 11,
    fontWeight: "700",
  },
  activeText: {
    color: "#15803D",
  },
  inactiveText: {
    color: "#64748B",
  },
  toggleButton: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 10,
  },
  disableButton: {
    backgroundColor: "#FFF1F2",
  },
  enableButton: {
    backgroundColor: "#E6F5F4",
  },
  toggleButtonText: {
    fontSize: 11,
    fontWeight: "800",
  },
  disableButtonText: {
    color: "#BE123C",
  },
  enableButtonText: {
    color: "#087E8B",
  },
  editButton: {
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 10,
    backgroundColor: "#EFF6FF",
  },
  editButtonText: {
    color: "#2563EB",
    fontSize: 11,
    fontWeight: "800",
  },
  deleteButton: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 10,
    backgroundColor: "#FFF1F2",
  },
  deleteButtonText: {
    color: "#BE123C",
    fontSize: 11,
    fontWeight: "800",
  },
  infoCard: {
    flexDirection: "row",
    backgroundColor: "#EAF4F7",
    borderRadius: 13,
    padding: 14,
    marginTop: 8,
  },
  infoIcon: {
    color: "#087E8B",
    fontSize: 18,
    marginRight: 10,
    fontWeight: "800",
  },
  infoText: {
    flex: 1,
    color: "#526B78",
    fontSize: 11,
    lineHeight: 17,
  },
  footer: {
    textAlign: "center",
    color: "#A0ADB5",
    fontSize: 10,
    marginTop: 25,
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 25,
    alignItems: "center",
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#173042",
  },
  emptyText: {
    fontSize: 12,
    color: "#82909C",
    marginTop: 7,
    textAlign: "center",
  },

  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.55)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  formModalCard: {
    width: "100%",
    maxWidth: 460,
    maxHeight: "90%",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 22,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  modalHeadingContainer: {
    flex: 1,
    paddingRight: 10,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#173042",
  },
  formSubtitle: {
    fontSize: 11,
    color: "#82909C",
    marginTop: 5,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },
  closeButtonText: {
    color: "#64748B",
    fontSize: 23,
    lineHeight: 26,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#526575",
    marginBottom: 7,
    marginTop: 12,
  },
  input: {
    backgroundColor: "#F7FAFB",
    borderWidth: 1,
    borderColor: "#E1E9EC",
    borderRadius: 10,
    paddingHorizontal: 13,
    paddingVertical: 12,
    fontSize: 13,
    color: "#173042",
  },
  descriptionInput: {
    minHeight: 75,
    textAlignVertical: "top",
  },
  formError: {
    color: "#DC2626",
    fontSize: 12,
    marginTop: 12,
  },
  formActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 10,
    marginTop: 22,
    marginBottom: 5,
  },
  formCancelButton: {
    paddingHorizontal: 17,
    paddingVertical: 13,
    borderRadius: 10,
    backgroundColor: "#F1F5F9",
  },
  formCancelText: {
    color: "#475569",
    fontWeight: "700",
    fontSize: 12,
  },
  saveButton: {
    backgroundColor: "#087E8B",
    paddingHorizontal: 19,
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: "center",
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 12,
  },
  confirmCard: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 22,
  },
  deleteIconCircle: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#FFF1F2",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },
  deleteIcon: {
    color: "#DC2626",
    fontSize: 23,
    fontWeight: "800",
  },
  confirmTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#173042",
  },
  confirmMessage: {
    fontSize: 13,
    color: "#718096",
    lineHeight: 20,
    marginTop: 12,
  },
  confirmActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 24,
  },
  cancelButton: {
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 10,
    backgroundColor: "#F1F5F9",
  },
  cancelButtonText: {
    color: "#475569",
    fontWeight: "700",
  },
  confirmDeleteButton: {
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 10,
    backgroundColor: "#DC2626",
  },
  confirmDeleteText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
});
